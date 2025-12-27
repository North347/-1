
		window.onload = function(){// 1. 自定义选择器函数，模拟jQuery的$
			function $(param){
				if(arguments[1] == true){
					return document.querySelectorAll(param);// 返回多个元素（伪数组）
				}else{
					return document.querySelector(param);// 返回单个元素
				}
			}
			var $box = $(".box");
			var $box1 = $(".box-1 ul li",true);// 获取所有轮播图片li（多个）
			var $box2 = $(".box-2 ul");// 轮播点容器
			var $box3 = $(".box-3");// 切换按钮容器
			var $length = $box1.length;// 轮播图数量（3张）
			
				// 3. 动态生成轮播点
			var str = "";
			for(var i =0;i<$length;i++){
				if(i==0){
					str +="<li class='on'>"+(i+1)+"</li>";// 第一个轮播点加.on类
				}else{
					str += "<li>"+(i+1)+"</li>";
				}
			}
			$box2.innerHTML = str;// 将生成的轮播点插入DOM
			
			// 4. 轮播图核心变量
			var current = 0;// 当前显示的轮播图索引（从0开始）
			
			var timer;// 定时器变量，用于自动播放
			timer = setInterval(go,2000);// 启动定时器，每2秒执行一次go函数
				// 5. 轮播图自动播放/下一张函数
			function go(){
				// 先隐藏所有轮播图，清空所有轮播点的.on类
				for(var j =0;j<$length;j++){
					$box1[j].style.display = "none";
					$box2.children[j].className = "";
				}
				// 边界判断：如果索引等于轮播图数量，重置为0（循环播放）
				if($length == current){
					current = 0;
				}
				// 显示当前索引的轮播图，给对应轮播点加.on类
				$box1[current].style.display = "block";
				$box2.children[current].className = "on";
				current++;// 索引自增，准备下一张
			}
			// 6. 鼠标悬浮轮播图时暂停，离开时继续
			for(var k=0;k<$length;k++){
				$box1[k].onmouseover = function(){
					clearInterval(timer);// 清除定时器，暂停播放
				}
				$box1[k].onmouseout = function(){
					timer = setInterval(go,2000);// 重启定时器，继续播放
				}
			}
			// 鼠标悬浮切换按钮时也暂停播放
			for(var p=0;p<$box3.children.length;p++){
				$box3.children[p].onmouseover = function(){
					clearInterval(timer);
				};
				$box3.children[p].onmouseout = function(){
					timer = setInterval(go,2000);
				}
			}
			// 7. 点击轮播点切换对应轮播图
			for(var u =0;u<$length;u++){
				$box2.children[u].index  = u;// 给每个轮播点添加index属性，记录自身索引
				$box2.children[u].onmouseover = function(){// 这里用mouseover比click更灵敏
					clearInterval(timer); // 暂停自动播放
					// 重置所有轮播图和轮播点
					for(var j=0;j<$length;j++){
						$box1[j].style.display = "none";
						$box2.children[j].className = "";
					}
					// 显示当前轮播点对应的轮播图
					this.className = "on";
					$box1[this.index].style.display = "block";
					current = this.index +1;// 更新current，保证自动播放从当前页继续
				}
				$box2.children[u].onmouseout = function(){
					timer = setInterval(go,2000);// 离开后继续自动播放
				}
			}
				// 8. 点击左右切换按钮实现上一张/下一张
			$box3.children[0].onclick = function(){// 左按钮（prev）
				back();
			}
			$box3.children[1].onclick = function(){// 右按钮（next）
				go();// 直接调用go函数，实现下一张
			}
				// 上一张函数
			function back(){
				// 重置所有轮播图和轮播点
				for(var j =0;j<$length;j++){
					$box1[j].style.display = "none";
					$box2.children[j].className = "";
				}
				// 边界判断：如果current为0，重置为轮播图数量（循环）
				if(current == 0){
					current = $length;
				}
				// 显示上一张轮播图
				$box1[current-1].style.display = "block";
				$box2.children[current-1].className = "on";
				current--;// 索引自减
			}
		}
	